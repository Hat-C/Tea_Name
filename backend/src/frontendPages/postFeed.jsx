export default function postFeed() {<div>
    <h1>posts</h1>
    <ul>
        {/*list all posts, ideally add an edit button somewhere for posts where the user matches the current log in*/}
    </ul>
</div>}

/*
suggested:
        (postList).map(item =>
            (<li>
                <button disabled={!hasAuthorization}>edit</button>
                <h1>{item.post_title}</h1>
                <sub>{userByID(item.user_id)} | {item.created} | {item.updated}</sub>
                <p>steep time: {item.steep_in_seconds}</p>
                <fieldset>
                    <legend>ingredients: </legend>
                    {getIngredietsForTea(item._id)}
                </fieldset>
            </li>)
        );
*/