class BWM
{
    make:string;
    model:string;
    year:number;

    constructor(make:string, model:string, year:number)
    {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start():void
    {
        console.log("Car is starting");
    }

    stop():void
    {
        console.log("Car is stopping");
    }

    commonFeatures():void
    {
        console.log("Common features of BWM");
    }
}

class ThreeSeries extends BWM
{
    cruiseContrrolEnabled:boolean;
    constructor(make:string, model:string, year:number, cruiseContrrolEnabled:boolean)
    {
        super(make, model, year);
        this.cruiseContrrolEnabled = cruiseContrrolEnabled;
    }

    details():void
    {
        console.log(`Make: ${this.make}, Model: ${this.model}, Year: ${this.year}, Cruise Control Enabled: ${this.cruiseContrrolEnabled}`);
    }

    cruiseControl(){
        this.cruiseContrrolEnabled = true;
        console.log("Cruise control enabled");
    }

    start(mode?: string): void {
        if (mode) {
            console.log(`Car is starting in ${mode} mode`);
        } else {
            console.log("Car is starting normally");
        }
    }

    stop():void 
    {
        console.log("Three series is stopping");
    }
}

class FiveSeries extends BWM
{
    parkingAssistanceEnabled:boolean;
    constructor(make:string, model:string, year:number, parkingAssistanceEnabled:boolean)
    {
        super(make, model, year);
        this.parkingAssistanceEnabled = parkingAssistanceEnabled;
    }

    details():void
    {
        console.log(`Make: ${this.make}, Model: ${this.model}, Year: ${this.year}, Parking Assistance Enabled: ${this.parkingAssistanceEnabled}`);
    }

    parkingAssistance(){
        this.parkingAssistanceEnabled = true;
        console.log("Parking assistance enabled");
    }

    start():void
    {
        console.log("Five series is starting");
    }

    stop():void 
    {
        console.log("Five series is stopping");
    }
}

var threeseries = new ThreeSeries( "BWM", "320i", 2020, false);
threeseries.start("Sport");
threeseries.commonFeatures();
threeseries.details();
threeseries.stop();
threeseries.cruiseControl();

var fiveseries = new FiveSeries( "BWM", "520i", 2021, false);
fiveseries.start();
fiveseries.commonFeatures();
fiveseries.details();
fiveseries.stop();
fiveseries.parkingAssistance();
console.log(fiveseries.make);
console.log(fiveseries.model);
console.log(fiveseries.year);
console.log(fiveseries.parkingAssistanceEnabled);