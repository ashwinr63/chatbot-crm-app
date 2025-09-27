from langchain_community.document_loaders import DataFrameLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from datasets import load_dataset
import pandas as pd
import os
import logging

logger = logging.getLogger(__name__)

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
        
        if os.path.exists(index_path):
            logger.info("Loading existing FAISS index...")
            vectorstore = FAISS.load_local(
                index_path, 
                embeddings, 
                allow_dangerous_deserialization=True
            )
        else:
            logger.info("Creating new FAISS index...")
            vectorstore = FAISS.from_documents(chunks, embeddings)
            vectorstore.save_local(index_path)
            logger.info(f"FAISS index saved to {index_path}")
        
        return vectorstore
        
    except Exception as e:
        logger.error(f"Error loading data: {str(e)}")
        raise

if __name__ == "__main__":
    vectorstore = load_and_embed_data()
    print("Bitext Customer Support dataset loaded and embedded successfully.")