import { Link } from "react-router-dom";
import homeLogo from '../../assets/home.png' 
import ListaProdutos from "../../components/produto/listaprodutos/ListaProdutos";


function Home() {
    return (
        <>
            <div className="bg-slate-900 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    
                    {/* Lado Esquerdo: Textos e Botão */}
                    <div className="flex flex-col gap-4 items-center justify-center py-12">
                        <h2 className='text-5xl font-bold'>
                            Seja bem vindo!
                        </h2>
                        <p className='text-xl'>
                            Aqui você encontra os melhores Games!
                        </p>

                        <div className="flex justify-around gap-4">
                            <Link 
                                to='/cadastrarproduto' 
                                className='rounded-none border-white border-2 px-8 py-2 text-white hover:bg-white hover:text-slate-900 transition-all duration-300'
                            >
                                Novo Produto
                            </Link>
                        </div>
                    </div>

                    {/* Lado Direito: Imagem */}
                    <div className="flex justify-center">
                        <img 
                            src={homeLogo} 
                            alt="Imagem Página Home" 
                            className='w-2/3' 
                        />
                    </div>
                </div>
            </div>
            
            {/*ListaProdutos */}
            <div className="bg-slate-200 py-8">
                <ListaProdutos />
            </div>
        </>
    );
}

export default Home;