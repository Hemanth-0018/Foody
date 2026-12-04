const ContactUs=()=>{
    return (
        <div>
            <h1 className="font-bold text-3xl p-4 m-4">Contact us Page</h1>
            <form action="">
                <input type="text" className ="bg-white border-amber-300 border-2 p-2 m-4" placeholder="name"/>
                <input type="text" className ="bg-white border-amber-300 border-2 p-2 m-4" placeholder="messsage"/>
                <button className="rounded bg-amber-500 p-2">Submit</button>
            </form>
        </div>
    );
};
export default ContactUs;