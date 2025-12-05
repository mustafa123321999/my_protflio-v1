import react, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {

    const formRef = useRef()

    const [ loading, setLoading ] = useState( false )

    const [ form, setForm ] = useState({
        name: '',
        email: '',
        message: ''
    })

    const handelCh = ({ target: { name, value }}) => {

        setForm({ ...form, [name]: value })
        
    }

    // service_2mmtxk2 

    const handelSend = async (e) => {
        
        e.preventDefault();
        setLoading( true );
        
        try{
            await emailjs.send(
                'service_2mmtxk2',
                'template_19kby9v',
                {
                    from_name: form.name,
                    to_name: 'Mustafa',
                    from_email: form.email,
                    to_email: 'amir.kamal.28.2011@gmail.com',
                    message: form.message
                },
                'src04c1bcGzVHXu3x'
            )

            setLoading( false )
            alert(`You'r message has been sent ! ✅️`)

            setForm({
                name: '',
                email: '',
                message: ''
            })

        } catch (error) {
            setLoading( false )
            alert(`oop's somethink went wrong 🚨 !!!`)
        }
    }

  return (

    <section className="c-space my-20" id='contact'>



        <div className="relative min-h-screen flex items-center justify-center flex-col">

            <img src="/assets/terminal.png" alt="terminal" className="absolute inset-0 min-h-screen" />


            <div className="contact-container">

                <h3 className="head-text ">Lets Talk !</h3>

                <p className="text-lg text-white-600 mt-3">

                    Whether you’re looking to build a 3D website, 
                    a sleek landing page, or a modern design — or 
                    if you need a Figma UI/UX developer to bring 
                    your project idea to life — feel free to reach 
                    out. I’m here to help turn your vision into reality.

                </p>

                <form action="" ref={formRef} onSubmit={handelSend} className="mt-12 flex flex-col space-y-7" >

                    <label htmlFor="" className='sapce-y-3'>

                        <span className='field-label'>Full Name :</span>

                        <input 
                            type="text" 
                            name='name' 
                            value={form.name} 
                            onChange={handelCh}
                            required
                            className='field-input'
                            placeholder='Mustafa Amir Kamal'
                         />

                    </label>

                    <label htmlFor="" className='sapce-y-3'>

                        <span className='field-label'>Email :</span>

                        <input 
                            type="email" 
                            name='email' 
                            value={form.email} 
                            onChange={handelCh}
                            required
                            className='field-input'
                            placeholder='amir.kamal.28.2011@gmail.com'
                         />

                    </label>

                    <label htmlFor="" className='sapce-y-3'>

                        <span className='field-label'>You'r message :</span>

                        <textarea 
                            type="message" 
                            name='message' 
                            value={form.message} 
                            onChange={handelCh}
                            required
                            rows={5}
                            className='field-input'
                            placeholder="Hi, I'm interested in..."
                         />

                    </label>

                    <button className='field-btn' type='submit' disabled={loading}>

                        {loading ? 'Sending' : 'Send Message'}

                        <img src="/assets/arrow-up.png" alt="arrow-up" className='field-btn_arrow' />

                    </button>

                </form>

            </div>
        </div>


    </section>

  )
}

export default Contact