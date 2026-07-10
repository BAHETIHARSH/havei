export default class SlideShow{

    constructor(data){

        this.data=data;

        this.index=0;

    }

    start(update){

        update(this.data[this.index],this.index);

        this.timer=setInterval(()=>{

            this.index++;

            if(this.index>=this.data.length){

                this.index=0;

            }

            update(this.data[this.index],this.index);

        },5000);

    }

    stop(){

        clearInterval(this.timer);

    }

}