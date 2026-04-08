import { Link } from 'react-router-dom'
import type { Produto } from '../../../models/Produto'

interface CardProdutoProps {
    produto: Produto
}

function CardProduto({ produto }: CardProdutoProps) {
    return (
        <div className='flex flex-col rounded-none overflow-hidden justify-between bg-white shadow-md border border-slate-200 relative'>
            
            {/* Ícones de Ação (Editar/Deletar) no topo direito como no Figma */}
            <div className="absolute top-2 right-2 flex gap-2">
                <Link to={`/editarproduto/${produto.id}`} className="text-slate-800 hover:text-indigo-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                </Link>
                <Link to={`/deletarproduto/${produto.id}`} className="text-slate-800 hover:text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                </Link>
            </div>

            {/* Imagem com padding para ficar centralizada no quadro branco */}
            <div className='p-6 flex justify-center'>
                <img 
                    src={produto.foto || 'https://via.placeholder.com/300x200?text=Sem+Foto'} 
                    alt={produto.nome} 
                    className='h-40 object-contain'
                />
            </div>

            {/* Informações do Produto centralizadas */}
            <div className='p-4 text-center border-t border-slate-100'>
                <h3 className='text-sm font-bold uppercase text-slate-800 truncate'>
                    {produto.nome}
                </h3>
                
                <p className='text-lg font-black text-slate-900 mt-1'>
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(produto.preco))}
                </p>

                <p className='text-xs text-gray-500 italic mt-1'>
                    Categoria: {produto.categoria?.tipo || 'N/A'}
                </p>
            </div>
            
            {/* Botão Comprar ocupando tudo */}
            <button className='w-full bg-loja-teal text-white py-2 font-bold uppercase text-sm hover:bg-loja-teal-dark transition-colors duration-300'>
                Comprar
            </button>
        </div>
    )
}

export default CardProduto