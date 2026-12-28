export default function ContinueLineWrapper(){
    return(
        <>
            {/* continue lines */}
            <div className="mt-8">
                <div className="w-full grid grid-cols-3 items-center">
                    <div className="h-px bg-primary-blue-100"></div>
                    <p className="text-primary-blue-100 text-center">Or continue with</p>
                    <div className="h-px bg-primary-blue-100"></div>
                </div>
            </div>
        </>
    )
}