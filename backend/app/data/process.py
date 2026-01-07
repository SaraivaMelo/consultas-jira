import pandas as pd
from pathlib import Path
from datetime import datetime
import re

def get_data(
        data_csv=None, 
        data_api=None, 
        texto: str = None, 
        dataInicio: str = None, 
        dataFim: str = None,  
        desenvolvedor: str=None, 
        tipo: str=None, 
        cliente: str=None
    ):

    if data_csv:
        caminho = Path(data_csv)
        df_data = pd.read_csv(caminho)
    elif data_api:
        df_data = pd.read_json(data_api)
    else:
        raise ValueError("Informe o caminho do CSV ou a URL da API")

    df_data = clean_data(df_data)

    if texto:
        df_data = df_data[
                df_data['projeto'].str.contains(texto, case=False, na=False) |
                df_data['cliente'].str.contains(texto, case=False, na=False) |
                df_data['desc_tarefa'].str.contains(texto, case=False, na=False) |
                df_data['num_tarefa'].str.contains(texto, case=False, na=False) |
                df_data['desenvolvedor'].str.contains(texto, case=False, na=False) |
                df_data['tipo_tarefa'].str.contains(texto, case=False, na=False) 

            ]
    
    df_data['criada_em_date'] = pd.to_datetime((df_data['criada_em']).apply(tradutor_meses), dayfirst=True)
    
    if dataInicio and dataFim:

        df_inicio = pd.to_datetime(dataInicio)
        df_fim = pd.to_datetime(dataFim)

        df_data = df_data[(df_data['criada_em_date'] >= df_inicio)  & (df_data['criada_em_date'] <= df_fim)]

    if desenvolvedor:
        df_data = df_data[df_data['desenvolvedor'] == desenvolvedor]
    
    if tipo:
        df_data = df_data[df_data['tipo_tarefa'] == tipo]

    
    if tipo:
        df_data = df_data[df_data['cliente'] == cliente]

    return df_data


def clean_data(df_data):
    df_data = df_data[['Nome do projeto', 'Campo personalizado (Clientes)', 'Resumo', 'Chave da item','Tipo de item','Status', 'Campo personalizado (Módulos RH)','Criado', 'Campo personalizado (Nome Suporte)', 'Prioridade', 'Atualizado(a)', 'Responsável', 'Resolvido', 'Sprint']]
    
    df_data = df_data.rename(columns={
        'Nome do projeto': 'projeto',
        'Campo personalizado (Clientes)': 'cliente',
        'Resumo': 'desc_tarefa',
        'Chave da item': 'num_tarefa',
        'Tipo de item':'tipo_tarefa',
        'Campo personalizado (Módulos RH)': 'modulo',
        'Criado':'criada_em',
        'Campo personalizado (Nome Suporte)':'nome_do_suporte',
        'Atualizado(a)':'atualizado_em',
        'Responsável': 'desenvolvedor',
        'Resolvido':'resolvido_em',
        'Prioridade': 'prioridade',
        'Sprint':'sprint',
        'Status': 'status'


    })

    # Tratativa no campo de datas, para uma melhor visualização no fron 
    df_data['criada_em'] = (df_data['criada_em']).apply(tradutor_meses).pipe(pd.to_datetime)
    df_data['criada_em'] = df_data['criada_em'].dt.strftime("%d/%m/%Y")

    df_data['atualizado_em'] = (df_data['atualizado_em']).apply(tradutor_meses).pipe(pd.to_datetime)
    df_data['atualizado_em'] = df_data['atualizado_em'].dt.strftime("%d/%m/%Y")

    df_data['desc_tarefa'] = df_data['desc_tarefa'].str.extract(r"(?:\]\s*-?|\-\s*)(.*)", expand=False).str.strip()
    df_data['cliente'] = df_data['cliente'].str.split('_').str[0].str.upper()

    df_data['prioridade'] = df_data['prioridade'].str.strip().map(prioridade)

    return df_data


meses = {
        "jan": "Jan", "fev": "Feb", "mar": "Mar", "abr": "Apr",
        "mai": "May", "jun": "Jun", "jul": "Jul", "ago": "Aug",
        "set": "Sep", "out": "Oct", "nov": "Nov", "dez": "Dec"
    }

prioridade = {
    "High": "Alta",
    "Highest": "Mais Alta",
    "Medium": "Média",
    "Low": "Baixa",
    "Lowest": "Mais Baixa"
}

def tradutor_meses (data_str):
    for pt, en in meses.items():
        data_str = re.sub(rf"\b{pt}\b", en, data_str, flags=re.IGNORECASE)
    
    return data_str

