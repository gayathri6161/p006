import React, { Component } from 'react';
import'./App.css';
class App extends Component {
  constructor(){
    super();
    this.state= {index: 0, slideCount: 3};
  }
  componentDidMount() {
this.interval= setInterval(this.autoSlide, 3000);
  }
  autoSlide(){
    let nextIndex=this.state.index + 1
alert(nextIndex);
  }
  render() {
    return (
      <>
       <header><div className='logo'> sliding pages</div></header> 
        <section>
          <div className='slider'>
            <div className='slides'> 
              <div className='slide s1'></div>
               <div className='slide s2'></div>
               <div className='slide s3'></div> 
</div> 
               </div>
        </section>
        <footer>copyright @ 2025.All rights reserved</footer>
      </>
    );
  }
}

export default App;