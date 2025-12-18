
export default function Contact() {
  return (
    <div className="h-[550px] ">
        <div className="flex items-center flex-col text-[#2C3E50] gap-1">
            <h2 className="text-[40px] font-[700]">CONTACT SECTION</h2>
    <div class="flex items-center gap-4 w-50">
  <div class="flex-1 h-[4px] bg-[#2C3E50]"></div>
  <span class="">★</span>
  <div class="flex-1 h-[4px] bg-[#2C3E50]"></div>
</div>
        </div>
<div className="w-1/2 m-auto mt-30">
    <input className="mb-2" type="text" placeholder="userName" />
    <hr className="mb-10"/>
    <input className="mb-2" type="text" placeholder="userAge" />
    <hr className="mb-10"/>
    <input className="mb-2" type="text" placeholder="userEmail" />
    <hr className="mb-10"/>
    <input className="mb-2" type="text" placeholder="userPassword" />
    <hr className="mb-4"/>

    <button className="bg-[#1ABC9C] text-white p-2 rounded cursor-pointer">Send Message</button>

    
</div>
    

    </div>
  )
}
