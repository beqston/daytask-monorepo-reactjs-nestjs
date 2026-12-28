export default function AuthPagesContainer({children}:{children:React.ReactNode}){
    return(
        <main className="bg-primary-black-100 p-8 md:p-12 w-full min-h-screen">
            {children}
        </main>
    )
}