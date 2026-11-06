
const getCurrentDate: Function = ( ): string => {
    const currentDate: Date = new Date( );
    const dateFormatOptions: Object = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }
    return currentDate.toLocaleDateString( 'en-US', dateFormatOptions );
}

export {
    getCurrentDate
}
