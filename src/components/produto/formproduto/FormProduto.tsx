import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type { Produto } from "../../../models/Produto";
import type { Categoria } from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormProduto() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // Estado para armazenar a lista de categorias que vem do backend
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    // Estado para a categoria selecionada no momento
    const [categoria, setCategoria] = useState<Categoria>({ id: 0, tipo: '' });

    // Estado inicial do produto com TODOS os campos do seu JSON
    const [produto, setProduto] = useState<Produto>({
        id: 0,
        nome: '',
        preco: undefined as unknown as number,
        foto: '',
        categoria: null,
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Busca as categorias para preencher o Select
    async function buscarCategorias() {
        await buscar('/categorias', setCategorias);
    }

    async function buscarProdutoPorId(id: string) {
        await buscar(`/produtos/${id}`, setProduto);
    }

    useEffect(() => {
        buscarCategorias();
        if (id !== undefined) {
            buscarProdutoPorId(id);
        }
    }, [id]);

    // Atualiza o objeto produto sempre que uma categoria for selecionada
    useEffect(() => {
        setProduto({
            ...produto,
            categoria: categoria,
        });
    }, [categoria]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setProduto({
            ...produto,
            [e.target.name]: e.target.value,
            categoria: categoria, // Garante que a categoria continue vinculada
        });
    }

    function retornar() {
        navigate("/produtos");
    }

    async function gerarNovoProduto(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        if (id !== undefined) {
            try {
                await atualizar(`/produtos`, produto, setProduto);
                alert('Produto atualizado!');
            } catch (error) {
                alert('Erro ao atualizar.');
            }
        } else {
            try {
                await cadastrar(`/produtos`, produto, setProduto);
                alert('Produto cadastrado!');
            } catch (error) {
                alert('Erro ao cadastrar.');
            }
        }

        setIsLoading(false);
        retornar();
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">
            <h1 className="text-4xl text-center my-8">
                {id === undefined ? 'Cadastrar Produto' : 'Editar Produto'}
            </h1>

            <form className="w-1/2 flex flex-col gap-4 mb-20" onSubmit={gerarNovoProduto}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="nome">Nome do Produto</label>
                    <input
                        type="text"
                        name='nome'
                        placeholder="Insira aqui o nome do produto"
                        className="border-2 border-slate-700 rounded p-2"
                        value={produto.nome}
                        onChange={atualizarEstado}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="preco">Preço do Produto</label>
                    <input
                        type="number"
                        step="0.01"
                        name='preco'
                        placeholder="Adicione aqui o preço do Produto"
                        className="border-2 border-slate-700 rounded p-2"
                        value={produto.preco}
                        onChange={atualizarEstado}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="foto">Foto do Produto</label>
                    <input
                        type="text"
                        name='foto'
                        placeholder="Adicione aqui a foto do produto"
                        className="border-2 border-slate-700 rounded p-2"
                        value={produto.foto}
                        onChange={atualizarEstado}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <p>Categoria</p>
                    <select 
                        name="categoria" 
                        id="categoria" 
                        className='border p-2 border-slate-800 rounded'
                        onChange={(e) => buscar(`/categorias/${e.currentTarget.value}`, setCategoria)}
                    >
                        <option value="" selected disabled>Selecione uma categoria</option>
                        {categorias.map((cat) => (
                            <option key={cat.id} value={cat.id} >{cat.tipo}</option>
                        ))}
                    </select>
                </div>

                <button
                    disabled={categoria.id === 0}
                    className="rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center disabled:bg-slate-300"
                    type="submit">
                    {isLoading ? <ClipLoader color="#ffffff" size={24} /> : <span>Cadastrar</span>}
                </button>
            </form>
        </div>
    );
}

export default FormProduto;