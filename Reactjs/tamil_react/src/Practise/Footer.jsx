function Footer_page(datas){

    console.log(datas.val)

    let company_name="Re_work solutions,Erode";
    console.log(company_name);
    let year=2026;
    
    const obj={
        name:"Tamilselvan",
        course:"Python full stack",
        fees:40000
    }
    const stu=[
        "html","css","js"
    ]
    return(
        <div>
            <p>
                {obj.name}-{obj.course}
            </p>
            <p>
                {stu[0]}
            </p>
            <p>
                <marquee behavior="" direction="" >
                    Copyrights @ {year}-{company_name}
                </marquee>
            </p>
            <img src={datas.val.tiger_img} alt="" style={{'width':'100%'}}/>
        </div>
    )
}

export default Footer_page;