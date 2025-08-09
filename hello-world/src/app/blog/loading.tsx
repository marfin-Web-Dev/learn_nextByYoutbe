export default  async function Loading(){
    await new Promise ((resolve) => {
        setTimeout(() =>{
            resolve('intentional loading')
        },2000)
    })
    return(
        <>
        <h1>Loading</h1>  
        </>
    )


}