import { FacebookLogo, InstagramLogo, LinkedinLogo } from '@phosphor-icons/react'

function Footer() {
    let data = new Date().getFullYear()

    return (
        <div className="flex justify-center bg-loja-dark text-white border-t-4 border-loja-teal">
            <div className="container flex flex-col items-center py-4">
                <p className='text-xl font-bold italic'>Loja de Games Generation | Copyright: {data}</p>
                <p className='text-lg'>Acesse nossas redes sociais</p>
                <div className='flex gap-4 mt-2'>
                    <LinkedinLogo size={38} weight='bold' className='hover:text-loja-teal cursor-pointer transition-colors' />
                    <InstagramLogo size={38} weight='bold' className='hover:text-loja-teal cursor-pointer transition-colors' />
                    <FacebookLogo size={38} weight='bold' className='hover:text-loja-teal cursor-pointer transition-colors' />
                </div>
            </div>
        </div>
    )
}

export default Footer