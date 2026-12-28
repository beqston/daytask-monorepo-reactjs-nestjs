export default function AutthContentWrapper({children}:{children:React.ReactNode}){
    return(
        <section className="grid content-start grid-cols-1 lg:w-[40%] m-auto pb-12 md:pb-4 lg:justify-center lg:align-top">
            {children}
        </section>
    )
}