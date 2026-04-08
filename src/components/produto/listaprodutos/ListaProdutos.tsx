import { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";
import type { Produto } from "../../../models/Produto";
import { buscar } from "../../../services/Service";
import CardProduto from "../cardproduto/CardProduto";

function ListaProdutos() {

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [produtos, setProdutos] = useState<Produto[]>([])

    
    useEffect(() => {
        buscarProdutos()    
    }, [produtos.length])

    async function buscarProdutos() {
        try {
            setIsLoading(true)
            
            
            await buscar('/produtos', setProdutos)
            
        } catch (error: any) {
            console.error("Erro ao buscar produtos:", error)
            alert("Erro ao listar os produtos.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            {isLoading && (
                <div className="flex justify-center w-full my-8">
                    <SyncLoader
                        color="#312e81"
                        size={32}
                    />
                </div>
            )}

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">

                    {(!isLoading && produtos.length === 0) && (
                            <span className="text-3xl text-center my-8">
                                Nenhum Produto foi encontrado!
                            </span>
                    )}

                    <div className='container mx-auto my-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 px-4'>
                            {
                                produtos.map((produto) => (
                                    <CardProduto key={produto.id} produto={produto}/>
                                ))
                            }
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListaProdutos;