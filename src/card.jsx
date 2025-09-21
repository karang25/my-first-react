import profilePic from './assets/karan.png'

function Card(){
    return(
        <>
        <hr />
        <div id='container'>
        <div className='card'>
            <img className='profilePic' src={profilePic} alt="profilePic" />
            <h1 className='Title'>Karan Ghanwat</h1>
            <p className='info'>I Am Software Developer.I create Apps And Websites</p>
        </div>
        </div>
        </>
    )
}

export default Card