from langchain_community.document_loaders import DataFrameLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from datasets import load_dataset
import pandas as pd
import os
import hashlib
import logging

logger = logging.getLogger(__name__)


def _compute_file_hash(filepath: str) -> str:
    """Compute SHA-256 hash of a file."""
    sha256 = hashlib.sha256()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            sha256.update(chunk)
    return sha256.hexdigest()


def _verify_index_integrity(index_path: str) -> bool:
    """Verify FAISS index files haven't been tampered with."""
    hash_file = os.path.join(index_path, ".index_hash")
    faiss_file = os.path.join(index_path, "index.faiss")
    pkl_file = os.path.join(index_path, "index.pkl")

    if not os.path.exists(hash_file):
        logger.warning("No index hash file found -- cannot verify integrity. "
                       "Will regenerate index from source data.")
        return False

    try:
        stored_hashes = {}
        with open(hash_file, "r") as f:
            for line in f:
                name, hash_val = line.strip().split(":")
                stored_hashes[name] = hash_val

        for name, filepath in [("index.faiss", faiss_file), ("index.pkl", pkl_file)]:
            if name not in stored_hashes:
                logger.warning(f"Missing hash for {name}")
                return False
            actual_hash = _compute_file_hash(filepath)
            if actual_hash != stored_hashes[name]:
                logger.error(f"INTEGRITY CHECK FAILED for {name}! "
                             f"Expected {stored_hashes[name]}, got {actual_hash}")
                return False

        logger.info("FAISS index integrity verified successfully")
        return True
    except Exception as e:
        logger.error(f"Error verifying index integrity: {e}")
        return False


def _save_index_hashes(index_path: str):
    """Save SHA-256 hashes of index files for future verification."""
    faiss_file = os.path.join(index_path, "index.faiss")
    pkl_file = os.path.join(index_path, "index.pkl")
    hash_file = os.path.join(index_path, ".index_hash")

    with open(hash_file, "w") as f:
        f.write(f"index.faiss:{_compute_file_hash(faiss_file)}\n")
        f.write(f"index.pkl:{_compute_file_hash(pkl_file)}\n")
    logger.info("Index hashes saved for integrity verification")


def load_and_embed_data():
    """Load Bitext Customer Support dataset and embed into FAISS with improved chunking."""
    try:
        # Load Bitext dataset
        logger.info("Loading Bitext customer support dataset...")
        dataset = load_dataset("bitext/Bitext-customer-support-llm-chatbot-training-dataset")
        df = dataset['train'].to_pandas()
        
        # Enhanced content creation with metadata
        df['content'] = df['instruction'] + "\n\nAnswer: " + df['response']
        df['metadata'] = df.apply(lambda x: {
            'source': 'bitext_dataset',
            'instruction': x['instruction'],
            'response': x['response']
        }, axis=1)
        
        # Create documents with metadata using proper LangChain Document format
        from langchain.schema import Document
        docs = []
        for _, row in df.iterrows():
            doc = Document(
                page_content=row['content'],
                metadata={
                    'source': 'bitext_dataset',
                    'instruction': row['instruction'],
                    'response': row['response']
                }
            )
            docs.append(doc)
        
        # Improved text splitting for better context preservation
        splitter = RecursiveCharacterTextSplitter(
            chunk_size=800,  # Increased for better context
            chunk_overlap=150,  # Better overlap
            separators=["\n\n", "\n", ". ", "! ", "? ", " ", ""],
            length_function=len
        )
        
        chunks = splitter.split_documents(docs)
        logger.info(f"Created {len(chunks)} document chunks")
        
        # Use better embedding model
        embeddings = HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-mpnet-base-v2",  # Better model
            model_kwargs={'device': 'cpu'},
            encode_kwargs={'normalize_embeddings': True}
        )
        
        index_path = "faq_index"

        if os.path.exists(index_path) and _verify_index_integrity(index_path):
            logger.info("Loading verified FAISS index...")
            vectorstore = FAISS.load_local(
                index_path,
                embeddings,
                allow_dangerous_deserialization=True
            )
        else:
            if os.path.exists(index_path):
                logger.warning("Index failed integrity check -- rebuilding from source data")
            logger.info("Creating new FAISS index...")
            vectorstore = FAISS.from_documents(chunks, embeddings)
            vectorstore.save_local(index_path)
            _save_index_hashes(index_path)
            logger.info(f"FAISS index saved to {index_path}")
        
        return vectorstore
        
    except Exception as e:
        logger.error(f"Error loading data: {str(e)}")
        raise

if __name__ == "__main__":
    vectorstore = load_and_embed_data()
    print("Bitext Customer Support dataset loaded and embedded successfully.")