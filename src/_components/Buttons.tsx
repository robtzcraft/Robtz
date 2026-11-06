
interface ButtonProps {
    href: string,
    children: string,
    download: boolean
}

function Button( { href, children, download=false }:ButtonProps ) {
    
    let href_value: string = '';
    download === true ? href_value = href : { };

    return (
        <>
            <a href={ href } download={ href_value } className='button'>{ children }</a>
        </>
    );
}

export {
    Button
}
