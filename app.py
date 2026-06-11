#pip install langchain ollama-langchain

from langchain_ollama import OllamaEmbeddings
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.decomposition import PCA
import mattplotlib.pyplot as plt
import numpy as np

embeddings=OllamaEmbeddings(model="llama3.2:1b")

words={
    "Royality" : ["king", "queen", "prince", "throne"],
    "Programming" : ["python", "function", "compiler", "javascript"],
    "Animals" : ["dog", "cat", "lion", "tiger"]
}

all_words = [w for group in words.values() for w in group]
all_labelas = [label for label, group in words.items() for _ in group]
all_embeddings = embeddings.embed_documents(all_words)

