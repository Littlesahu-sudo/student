import js from '@eslint/js';
import React,{Fragment, useRef} from 'react'

const FormHandling = () => {

    const nameRef=useRef();
    const emailRef=useRef()
    const passwordRef=useRef()
    const ageRef=useRef()
    const dateref=useRef()
    const colorRef=useRef()
    const rangeRef=useRef()
    const fileRef=useRef()
    const HtmlRef=useRef()
    const cssRef=useRef()
    const jsRef=useRef()
    const reactRef=useRef()
    const maleRef=useRef()
    const femaleRef=useRef()
    const otherRef=useRef()
    const courseRef=useRef()
    const addressRef=useRef()
    const mernskills=useRef([])
    const myskills=useRef([])
    const skillsValue=["html","css","react","mongoDb","sql","javascript","bootstrap","node.js","express.js","orcel","UI&UX"];

    const handleForm=(e)=>{
        e.preventDefault();

    console.log("Name",nameRef.current.value);
    console.log("Email",emailRef.current.value);
    console.log("Password",passwordRef.current.value);
    console.log("Age",ageRef.current.value);
    console.log("DOB",dateref.current.value);
    console.log("Favorite Color",colorRef.current.value);
    console.log("Range Value",rangeRef.current.value);
    console.log("Resume",fileRef.current.files[0]?.name||"No files selected");
    console.log("Gender",maleRef.current.checked?"Male":femaleRef.current.checked?"Female":otherRef.current.checked?"other":"");
    console.log("course",courseRef.current.value);
    console.log("Address",addressRef.current.value);

    const skills=[];
    if(HtmlRef.current.checked){
      skills.push(HtmlRef.current.value)
    }
    if(cssRef.current.checked){
      skills.push(cssRef,current.value)
    }
    if(jsRef.current.checked){
      skills.push(jsRef.current.value)
    }
    if(reactRef.current.checked){
      skills.push(reactRef.current.value)
    }
    HtmlRef.current.checked=false
    cssRef.current.checked=false
    jsRef.current.checked=false
    reactRef.current.checked=false
    console.log(skills);
    

    maleRef.current.checked=false

    const selectedvalues=mernskills.current.filter((ele)=>(ele && ele.checked)).map((ele)=>ele.value)
    // console.log(selectedvalues);

    mernskills.current.map((ele)=>ele.checked=false)

    const myselectedvalues=myskills.current.filter((ele)=>ele && ele.checked)[0].value
    console.log(myselectedvalues);

    }
  return (
    <div className='table'>
        <h2>Registration Form</h2>
        <form onSubmit={handleForm}>
            <label>Name:
              <br />
                <input type="text" name='name' placeholder='Full Name' ref={nameRef} />
            </label>
            <br /><br />

           <label>Email:
            <br />
             <input type="email" name='email' placeholder='Email' ref={emailRef} />
           </label>
            <br /><br />

           <label>Password:
            <br />
             <input type="password" name='password' placeholder='Password' ref={passwordRef} />
           </label>
            <br /><br />

           <label>Age:
            <br />
             <input type="number" name='age' placeholder='Age' ref={ageRef} />
           </label>
            <br /><br />

            <label>DOB:
              <br />
                <input type="date" name='dob'ref={dateref} />
            </label>
            <br /><br />

            <label>Favorite Color:
              <br />
                <input type="color" name='color' ref={colorRef} />
            </label>
            <br /><br />

           <label>Skills Percentage(0 to 100):
            <br />
             <input type="range" name='file' min="0" max="100" ref={rangeRef} />
           </label>
            <br /><br />


           <label>Resume:
            <br />
             <input type="file" name='file' ref={fileRef} />
           </label>
            <br /><br />

            <label>Subject:
            <input type="checkbox" name='subject' value="" ref={HtmlRef}/>HTML
            <input type="checkbox" name='subject' value="" ref={cssRef}/>CSS
            <input type="checkbox" name='subject' value="" ref={jsRef} />Javascript
            <input type="checkbox" name='subject' value="" ref={reactRef}/>React
            </label>
            <br /><br />

            <label>
                Gender:
                <br />
                <input type="radio" name='gender' value="gender" ref={maleRef} />Male
                <input type="radio" name="gender" value="gender" ref={femaleRef}/>Female
                <input type="radio" name="other" value="gender" ref={otherRef} />other
            </label>
            <br /><hr />

            <label>Course:
              <br />
                <select name="course" ref={courseRef}>
                <option value="">---Select Course---</option>
                <option value="java">Java</option>
                <option value="mern">Mern</option>
                <option value="python">Python</option>
            </select>
            </label>
            <br /><br />

            {skillsValue.map((ele, index) => (
                    <Fragment key={index}>
                        <label htmlFor={ele}>
                            <input type="checkbox" value={ele} id={ele} ref={(val)=>mernskills.current[index]=val}/> {ele.toUpperCase()}
                        </label>
                    </Fragment>
                ))}

            <br />
            <hr />
            
            {skillsValue.map((ele, index) => (
                    <Fragment key={index}>
                        <label htmlFor={ele}>
                            <input type="radio" value={ele} name="" id={ele} ref={(val)=>myskills.current[index]=val}/> {ele.toUpperCase()}
                        </label>
                    </Fragment>
                ))}
           <label>Address:
            <br />  9
             <textarea name="address" placeholder='Enter Address' ref={addressRef}></textarea>
           </label>
            <br /><br />

            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default FormHandling