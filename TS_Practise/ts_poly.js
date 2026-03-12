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
var StaffMember = /** @class */ (function () {
    function StaffMember() {
    }
    StaffMember.prototype.print = function () {
        console.log("Employee Details:");
    };
    return StaffMember;
}());
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager(firstName, lastName, designation) {
        var _this = _super.call(this) || this;
        _this.firstName = firstName;
        _this.lastName = lastName;
        _this.designation = designation;
        return _this;
    }
    Manager.prototype.print = function () {
        _super.prototype.print.call(this); // calling the print method of the parent class
        console.log("Name: ".concat(this.firstName, " ").concat(this.lastName, ", Designation: ").concat(this.designation));
    };
    return Manager;
}(StaffMember));
var Developer = /** @class */ (function (_super) {
    __extends(Developer, _super);
    function Developer(firstName, lastName, designation) {
        var _this = _super.call(this) || this;
        _this.firstName = firstName;
        _this.lastName = lastName;
        _this.designation = designation;
        return _this;
    }
    Developer.prototype.print = function () {
        _super.prototype.print.call(this); // calling the print method of the parent class
        console.log("Name: ".concat(this.firstName, " ").concat(this.lastName, ", Designation: ").concat(this.designation));
    };
    return Developer;
}(StaffMember));
var lead = /** @class */ (function (_super) {
    __extends(lead, _super);
    function lead(firstName, lastName, designation) {
        var _this = _super.call(this) || this;
        _this.firstName = firstName;
        _this.lastName = lastName;
        _this.designation = designation;
        return _this;
    }
    lead.prototype.print = function () {
        _super.prototype.print.call(this); // calling the print method of the parent class
        console.log("Name: ".concat(this.firstName, " ").concat(this.lastName, ", Designation: ").concat(this.designation));
    };
    return lead;
}(StaffMember));
var employees = new Array(new Manager("Santosh", "Kumar", "Manager"), new Developer("John", "Doe", "Developer"), new lead("Jane", "Smith", "Lead"));
for (var _i = 0, employees_1 = employees; _i < employees_1.length; _i++) {
    var employee = employees_1[_i];
    employee.print(); // Output: Employee Details: Name: Santosh Kumar, Designation: Manager
}
