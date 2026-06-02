function Footer(props:any) {
    console.log(props);
  return (
    <>
<h1>FOOTER COMPONENT</h1>
<p>{props.name}</p>
<p>{props.age}</p> 
<h1>Footer</h1>
    
    </>
  )
}

export default Footer