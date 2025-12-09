const ArticleStatus = ({ isNew }) => {
    return isNew && <strong> (NEW!!)</strong>;
}

const NewArticle = () => {
    return <strong> (NEW!!)</strong>;
}

function Article(props) {
    return (
        <>
            <h3>{props.title}</h3>
            <small>
                Date: {props.date}, tags={props.tags.join(", ")}
                <ArticleStatus isNew={props.isNew} />
                {props.isNew && <NewArticle />}
                {/* {props.isNew && " (NEW!!)"} */}
            </small>
        </>
    );
}

export default Article;