import { useState } from 'react';

function Search(props) {
    const [search, setSearch] = useState("");
    const onChangeSearch = (event) => {
        setSearch(event.target.value);
        props.onSearch(event.target.value);
    }
    
    return (
        <>
            <div>
                Cari artikel : <input onChange={onChangeSearch}></input>
            </div>
            <small>Ditemukan data dengan pencarian kata {search}</small>
        </>
    );
}

export default Search;