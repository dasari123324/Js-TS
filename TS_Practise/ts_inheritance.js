var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var BWM = /** @class */ (function () {
    function BWM(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    BWM.prototype.start = function () {
        console.log("Car is starting");
    };
    BWM.prototype.stop = function () {
        console.log("Car is stopping");
    };
    BWM.prototype.commonFeatures = function () {
        console.log("Common features of BWM");
    };
    return BWM;
}());
var ThreeSeries = /** @class */ (function (_super) {
    __extends(ThreeSeries, _super);
    function ThreeSeries(make, model, year, cruiseContrrolEnabled) {
        var _this = _super.call(this, make, model, year) || this;
        _this.cruiseContrrolEnabled = cruiseContrrolEnabled;
        return _this;
    }
    ThreeSeries.prototype.details = function () {
        console.log("Make: ".concat(this.make, ", Model: ").concat(this.model, ", Year: ").concat(this.year, ", Cruise Control Enabled: ").concat(this.cruiseContrrolEnabled));
    };
    ThreeSeries.prototype.cruiseControl = function () {
        this.cruiseContrrolEnabled = true;
        console.log("Cruise control enabled");
    };
    ThreeSeries.prototype.start = function (mode) {
        if (mode) {
            console.log("Car is starting in ".concat(mode, " mode"));
        }
        else {
            console.log("Car is starting normally");
        }
    };
    ThreeSeries.prototype.stop = function () {
        console.log("Three series is stopping");
    };
    return ThreeSeries;
}(BWM));
var FiveSeries = /** @class */ (function (_super) {
    __extends(FiveSeries, _super);
    function FiveSeries(make, model, year, parkingAssistanceEnabled) {
        var _this = _super.call(this, make, model, year) || this;
        _this.parkingAssistanceEnabled = parkingAssistanceEnabled;
        return _this;
    }
    FiveSeries.prototype.details = function () {
        console.log("Make: ".concat(this.make, ", Model: ").concat(this.model, ", Year: ").concat(this.year, ", Parking Assistance Enabled: ").concat(this.parkingAssistanceEnabled));
    };
    FiveSeries.prototype.parkingAssistance = function () {
        this.parkingAssistanceEnabled = true;
        console.log("Parking assistance enabled");
    };
    FiveSeries.prototype.start = function () {
        console.log("Five series is starting");
    };
    FiveSeries.prototype.stop = function () {
        console.log("Five series is stopping");
    };
    return FiveSeries;
}(BWM));
var threeseries = new ThreeSeries("BWM", "320i", 2020, false);
threeseries.start("Sport");
threeseries.commonFeatures();
threeseries.details();
threeseries.stop();
threeseries.cruiseControl();
var fiveseries = new FiveSeries("BWM", "520i", 2021, false);
fiveseries.start();
fiveseries.commonFeatures();
fiveseries.details();
fiveseries.stop();
fiveseries.parkingAssistance();
console.log(fiveseries.make);
console.log(fiveseries.model);
console.log(fiveseries.year);
console.log(fiveseries.parkingAssistanceEnabled);
