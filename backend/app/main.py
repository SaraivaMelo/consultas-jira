from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import data_router
from app.core import config

app = FastAPI(title='Backend Jira')


app.add_middleware(
    CORSMiddleware, 
    allow_origins=["http://localhost:4200"],
    allow_methods=[''],
    allow_headers=['']
)

app.include_router(data_router.router, prefix='/data',tags=['Data'])

app.get('/')

def root():
    return {"message": "API funcionando! "}
