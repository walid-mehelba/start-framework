
export default function Footer() {
  return (
    <footer className="bg-[#2C3E50] h-[370px]">
      <div className="flex justify-around text-center text-white h-[100%] items-center ">
        <div className="w-1/4">
            <h2 className="text-[28px] font-[500]">LOCATION</h2>
            <p>2215 John Daniel Drive</p>
           <p>Clark, MO 65243</p>
        </div>
        <div className="w-1/4">
            <h2 className="text-[28px] font-[500]">AROUND THE WEB</h2>
            <div className="flex gap-4 justify-center">
                <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white ">
                    <i className="fa-brands fa-facebook text-xl "></i>
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white ">
                    <i className="fa-brands fa-twitter text-xl"></i>
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white ">
                    <i className="fa-brands fa-linkedin text-xl"></i>
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white ">
                    <i className="fa-solid fa-earth text-xl"></i>
                </div> 
            </div>
        </div>
        <div className="w-1/4">
            <h2 className="text-[28px] font-[500]">ABOUT FREELANCER</h2>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>
      <div className="h-[70px] bg-[#1A252F] text-white ">
        <div className=" flex justify-center items-center h-[100%] ">
            <p>Copyright © Your Website 2021</p>
        </div>
      </div>
    </footer>
  )
}
