import pandas as pd
from app.data.process import  get_data as fetch_data
from app.core import config
import numpy as np

def get_data_service(texto: str=None, dataInicio: str=None, dataFim: str=None, desenvolvedor: str=None, tipo: str=None, cliente: str=None):
    df = fetch_data(
        data_csv=config.DATA_PATH,
        texto=texto,
        dataInicio=dataInicio,
        dataFim=dataFim,
         desenvolvedor=desenvolvedor, 
         tipo=tipo, 
         cliente=cliente
        )
    print("Chegou essa data aqui para Texto: ", texto)
    df = df.replace({np.nan: None})
    return df.to_dict(orient='records')