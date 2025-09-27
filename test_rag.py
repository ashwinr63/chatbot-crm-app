import asyncio
from data.data_loader import load_and_embed_data
from rag.rag_pipeline import setup_rag_pipeline, process_query
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(message)s")
logger = logging.getLogger(__name__)

async def test_rag():
    try:
        logger.info("Loading vectorstore...")
        vectorstore = load_and_embed_data()
        logger.info("Setting up RAG pipeline...")
        setup_rag_pipeline(vectorstore)

        query = "How can I create an account?"
        logger.info(f"Processing query: {query}")
        response = await process_query(query)
        logger.info(f"Response: {response}")
        print(response)
    except Exception as e:
        logger.error(f"Error during test: {str(e)}")
        print(f"Error: {str(e)}")

if __name__ == "__main__":
    asyncio.run(test_rag())