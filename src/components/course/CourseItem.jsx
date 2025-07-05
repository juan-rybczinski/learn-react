function HeartIconBtn({isFavorite = false, onClick}) {
    return (
        <button className="btn" onClick={(e) => onClick(e)}>
            <img className="icon-heart" src={isFavorite ? "/img/heart-fill-icon.svg" : "/img/heart-icon.svg"}/>
        </button>
    );
}

function LinkIconBtn({link}) {
    return (
        <a className="btn" href={link} target="_blank" rel="noreferrer">
            <img className="icon-heart" src="/img/link-icon.svg"/>
        </a>
    )
}

export default function CourseItem({title, description, thumbnail, isFavorite, link}) {
    const isEmpty = false;

    if (isEmpty) {
        return (
            <p>강의가 없습니다.</p>
        )
    }

    function handleFavorite(e) {
        e.stopPropagation();
        alert(isFavorite ? '좋아요!' : '모르겠어요');
    }

    function handleItemClick() {
        link && open(link, '_blank');
    }

    return (
        <article className="course" onClick={handleItemClick}>
            <img className="course__img" src={thumbnail} alt="강의 이미지"/>
            <div className="course__body">
                <div className="course__title">{title}</div>
                <div className="course__description">{description}</div>
            </div>
            <div className="course__icons">
                <HeartIconBtn isFavorite={isFavorite} onClick={handleFavorite}/>
                {link && <LinkIconBtn link={link}/>}
            </div>
        </article>
    );
}