import ImgViewer from "./ImgViewer"

// los parametros de un componente es UN OBJETO
// const DynamicCard = (props) => {

const DynamicCard = ({ description, text, imgUrl}) => {

    //<DynamicCard description="pepe" imgUrl='https://picsum.photos/200/300' />
    
    //console.log('props', props) // props {description="pepe", imgUrl='https://picsum.photos/200/300'}

    return (
        <div className="col-sm-12 col-md-6 col-lg-4">
            <div className="card myCard">
                <img className="card-img-top" src={imgUrl} alt="random pic" />
                <ImgViewer  imagen={imgUrl}/>
                <p>
                    {description}                    
                </p>
                {/* <p>
                    {description}                    
                </p>
                <p>
                    {description}                    
                </p>
                <p>
                    {description}                    
                </p>
                <p>
                    {description}                    
                </p>
                <p>
                    {description}                    
                </p> */}

                <footer>
                    {text}
                    
                </footer>
            </div>
        </div>
    )
}

export default DynamicCard