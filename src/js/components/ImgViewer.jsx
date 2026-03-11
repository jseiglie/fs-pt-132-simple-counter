
const ImgViewer = (props) => {

    //  <ImgViewer  imagen={props.imgUrl}/>


    return (
        <a className="btn btn-primary" href={props.imagen} target="_blank">
            ver la foto
        </a>
    )
}

export default ImgViewer