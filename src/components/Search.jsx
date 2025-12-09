import { useState } from 'react';

function Search(props) {
    const [search, setSearch] = useState("");
    const onChangeSearch = () => {
        props.onSearch(search);
    }
    const SearchKeydown = (e) => {
        if (e.key === 'Enter') {
            onChangeSearch();
        }
    }
    
    return (
        <>
            <div>
                Cari artikel : <input onChange={e => setSearch(e.target.value)} onKeyDown={SearchKeydown}></input>
                <button onClick={onChangeSearch}>Cari</button>
            </div>
            <small>Ditemukan {props.totalPosts} data dengan pencarian kata {search}</small>
        </>
    );
}

export default Search;