
import { marked } from 'marked';

const convert_to_HTML: Function = ( file: string ): any => {
    const html_code: any = marked.parse( file );
    if( !html_code ) {
        console.error( `[MARKED]: Error converting markdown file into HTML` );
        return;
    }
    return html_code;
};

export { convert_to_HTML };
