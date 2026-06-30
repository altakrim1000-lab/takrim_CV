import Image from "next/image";


export default function page(){
    return(
     
       <div>
          <nav className="mt-4 mx-auto w-2/3 flex items-center justify-between">
        <div>
          <h2 className="text-5xl font-semibold">Al takrim Hossain Iptu</h2>
        </div>
        <div>
          <Image src="/photo.png" width={50} height={50} alt="profile" />
        </div>
      </nav>
      <div className="mt-4 mx-auto w-2/3">
        <h4 className=""><strong>Junior Frontend Developer</strong></h4>
        <p>Bangladesh</p>
        <p>Chittagong-Mirsarai</p>
        <p><i>altakrim1000@gmail.com</i></p>
        <p>o1835684625</p>
      </div>
      <div className="mt-4 w-2/3 mx-auto">
        <h3 className="font-semibold text-2xl">Skils_____</h3>
        <p>HTML, CSS, JavaScript, Accessibilty, Figma to Design, Responsive Web Design <br /> Technical Writing, Presentaion.</p>
      </div>
       </div>
     
    )
}