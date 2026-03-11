
const CardGallery = ({url, title, date}) => {



    return (
        <div className="card">
            <img className="card-img-top" src={url} alt={title} />
            <div className="card-footer">
                <h4>{title}</h4>
                <span>{date}</span>
            </div>
        </div>
    )
}

export default CardGallery