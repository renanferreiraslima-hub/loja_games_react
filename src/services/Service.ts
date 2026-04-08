import axios from "axios";

const api = axios.create({
    baseURL: 'https://lojagames-nest-ypqr.onrender.com' 
})

// Busca dados (Lista ou por ID)
export const buscar = async (url: string, setDados: Function, header?: Object) => {
    const resposta = await api.get(url, header)
    setDados(resposta.data)
}

// Cria novos registros
export const cadastrar = async (url: string, dados: Object, setDados: Function, header?: Object) => {
    const resposta = await api.post(url, dados, header)
    setDados(resposta.data)
}

// Atualiza registros existentes
export const atualizar = async (url: string, dados: Object, setDados: Function, header?: Object) => {
    const resposta = await api.put(url, dados, header)
    setDados(resposta.data)
}

// Deleta registros
export const deletar = async (url: string, header?: Object) => {
    await api.delete(url, header)
}