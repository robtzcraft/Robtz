
import { Button } from "@/_components/Buttons";
import { getCurrentDate } from "@/app/_utilities/date";
import Image from "next/image";
import { useRef, useState } from "react";

function Header(  ) {

    const dialogRef = useRef<HTMLDialogElement | null>( null );
    const nameRef = useRef<HTMLInputElement | null>( null );
    const emailRef = useRef<HTMLInputElement | null>( null );
    const subjectRef = useRef<HTMLInputElement | null>( null );
    const messageRef = useRef<HTMLTextAreaElement | null>( null );
    const formRef = useRef<HTMLFormElement | null>( null );
    const submitRef = useRef<HTMLButtonElement | null>( null );

    const [ submitContent, setSubmitContent ] = useState<any>( 'Submit' );

    /* Controls the content of the Submit button to indicate the user if the action is being executed or not */
    const toggleSubmitContent: Function = ( ) => {
        ( submitContent === 'Submit' ) ? setSubmitContent( 'Sending...' ): setSubmitContent( 'Submit' );
    }

    const openDialog: Function = ( e: any ) => {
        e.preventDefault( );
        // console.log( 'deberia abrir' );
        dialogRef.current ? dialogRef.current.show( ) : { };
    }

    const currentDate: string = getCurrentDate( );
    console.log( currentDate )

    return (
        <>
            <header className='header'>
                <div className='headerContainer'>
                    <a href="#" className='headerLogo'>
                        <Image
                            src={ '' }
                            alt='logo'
                        />
                        <p>Robtz</p>
                    </a>
                    <button type='submit' onClick={ ( ) => { setOptionsOpen( !optionsOpen ) } } ></button>
                </div>

                {
                    optionsOpen &&
                    <div>
                        <ul>
                            <li>
                                <a href=""></a>
                            </li>
                            <li>
                                <a href=""></a>
                            </li>
                            <li>
                                <a href=""></a>
                            </li>
                            <li>
                                <a href={ String( process.env.CV_URL ) } onClick={ ( ) => setOptionsOpen( !optionsOpen ) } target='_blank'>Download CV</a>
                            </li>
                        </ul>
                    </div>
                }

                <nav className="headerNavbar">
                    <a href='https://github.com/robtzcraft' target='_blank'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-github"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" /></svg>
                    </a>
                    <a href='https://www.linkedin.com/in/jorge-azuara-251427239/' target='_blank'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-linkedin"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 11v5" /><path d="M8 8v.01" /><path d="M12 16v-5" /><path d="M16 16v-3a2 2 0 1 0 -4 0" /><path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z" /></svg>
                    </a>
                    <a href="#" onClick={ openDialog }>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-mail"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" /><path d="M3 7l9 6l9 -6" /></svg>
                    </a>
                    <Button
                        href={ String( process.env.CV_URL ) }
                        children={ 'Download CV' }
                        download={ true }
                    />
                </nav>

                { /* Dialog */ }
                <dialog ref={ dialogRef } className='dialogPopUp'>
                    <div className='dialogPopUpHeader'>
                        <p>Let's talk!</p>
                        <p>Contact me by filling out this form or emailing me at <span>jorgeluisah47@gmail.com</span></p>
                    </div>
                    <div className='dialogPopUpForm' id='dialogPopUpForm'>
                        <form ref={ formRef } onSubmit={ closeDialog } >
                            <input type="text" ref={nameRef} placeholder='Enter your name' maxLength={40} required />
                            <input type="email" ref={emailRef} placeholder='Enter your email' maxLength={255} required />
                            <input type="text" ref={subjectRef} placeholder='Email Subject' maxLength={255} required />
                            <textarea name='userMessage' ref={messageRef} placeholder='Type your message here!' maxLength={1000} required></textarea>
                            <button className='button' ref={submitRef} type='submit'>{submitContent}</button>
                        </form>
                    </div>
                </dialog>

            </header> 
        </>
    );
}

export {
    Header
}
