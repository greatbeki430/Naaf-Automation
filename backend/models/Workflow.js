const mongoose = require("mongoose");

const actionSchema = new mongoose.Schema({
  app: {
    type: String,
    required: true,
    enum: ["telegram", "google_sheets", "email", "sms"],
  },
  action: {
    type: String,
    required: true,
  },
  config: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
  },
  order: {
    type: Number,
    required: true,
    min: 1,
  },
});

const triggerSchema = new mongoose.Schema({
  app:{
    type:String,
    required:true,
    enum:['telegram', 'google_sheets', 'webhook']
  },
  event:{
    type:String,
    required:true
  },
  config:{
    type:Map,
    of:mongoose.Schema.Types.Mixed
  }
});

const workflowSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    trim:true,
    maxlength:100
  },
  description:{
    type:String,
    trim:true,
    maxlength:500
  },
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
  },
  trigger:{
    type:triggerSchema,
    required:true
  },
  actions:[actionSchema],
  isActive:{
    type:Boolean,
    default:true
  },
  lastRun:{
    type:Date
  },
  runCount:{
    type:Number,
    default:0
  },
  successCount: {
    type:Number,
    default:0
  },
  errorCount:{
    type:Number,
    default:0
  },
  lastError:{
    message:String,
    timestamp:Date
  },
  createdAt:{
    type:Date,
    default:Date.now
  },
  updatedAt:{
    type:Date,
    default:Date.now
  }
});

//Index for better query performance
workflowSchema.index({userId:1, isActive:1});
workflowSchema.index({createdAt: -1});
workflowSchema.index({'trigger.app': 1, 'trigger.event': 1});

//update updatedAt timestamp before saving
workflowSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

//Virtual for success rate
workflowSchema.virtual('successRate').get(function(){
if(this.runCount === 0) return 0;
return ((this.successCount / this.runCount) * 100).toFixed(1);
});

//Method to log execution
workflowSchema.methods.logExecution = function(success = true, errorMessage = null){
  this.runCount += 1;
  this.lastRun = new Date();

  if(success){
    this.successCount += 1;
  }else{
    this.errorCount += 1;
    this.lastError = {
      message:errorMessage,
      timestamp: new Date()
    };
  }
  return this.save();
};

//Transform output
workflowSchema.methods.toJSON = function(){
  const workflow = this.toObject();
  workflow.successRate = this.successRate;
  delete workflow.__v;
  return workflow;
};

module.exports = mongoose.model('Workflow', workflowSchema);


