import { Link } from "react-router-dom"
import logoMarca from '../../assets/logo_games.png'



function Navbar() {
    return (
        <div className='w-full bg-loja-dark text-white flex justify-center py-4 border-b border-loja-teal'>
            <div className="container flex justify-between items-center text-lg px-4">
                
                {/* Logo / Nome da Loja */}
                <Link to='/home' className='text-2xl font-bold uppercase flex items-center gap-2'>
                    <img 
                    src= {logoMarca}
                    alt= "Loja de Games"
                    className="w-50"
                    />
                </Link>

                {/* Links de Navegação */}
                <div className='flex gap-6 items-center'>
                    <Link to='/produtos' className='hover:text-loja-teal transition-colors'>Produtos</Link>
                    <Link to='/categorias' className='hover:text-loja-teal transition-colors'>Categorias</Link>
                    <Link to='/cadastrarproduto' className='hover:text-loja-teal transition-colors'>Cadastrar Produto</Link>
                    
                    {/* Ícones (Exemplo de Carrinho/User que aparecem no Figma) */}
                    <div className="flex gap-4 ml-4 border-l border-slate-700 pl-4">
                        <button className="hover:text-loja-teal">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar