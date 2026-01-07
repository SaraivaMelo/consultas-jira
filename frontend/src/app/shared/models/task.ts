interface TaskBase{
        cliente: string;
        criada_em: string;
        desenvolvedor: string;
}

export interface Task extends TaskBase{
        atualizado_em: string;
        desc_tarefa: string;
        modulo: string;
        nome_do_suporte: string;
        num_tarefa: string;
        prioridade: string;
        projeto: string;
        resolvido_em: string;
        sprint: string;
        tipo_tarefa: string;
}


export interface TaskFilters extends Partial<TaskBase> {
        texto?: string;
        dataInicio?: Date;
        dataFim?: Date;
        status?: string;
        nome_do_suporte?: string;
}