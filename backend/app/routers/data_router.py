from fastapi import APIRouter, Query
from typing import Optional
from app.services.data_service import get_data_service

router = APIRouter()





@router.get('/')

def get_data_endpoint( texto: Optional[str] = Query(None),  
                      dataInicio: Optional[str] = Query(None), 
                      dataFim: Optional[str] = Query(None),
                      desenvolvedor: Optional[str] = Query(None),
                      cliente: Optional[str] = Query(None),
                      tipo: Optional[str] = Query(None)
                      ):
    
    print("NO ROUTER Chegou essa data aqui para inicio: ", texto)
 

    return get_data_service(texto=texto, dataInicio=dataInicio,  dataFim=dataFim, desenvolvedor=desenvolvedor, tipo=tipo, cliente=cliente)

