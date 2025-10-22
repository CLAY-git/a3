config.initpage = function(formNode){
	
	var myForm = formNode.page.getForm();
	var event = formNode.event;

    var check_type = myForm.findField('fyj_quality_case__fyj_check_type');//多单位控件
    var spot_check_type = myForm.findField('fyj_quality_case__fyj_spot_check_type');//序列号管理控件
    
  	
    var becreate = function(){
        var fyj_check_type = myForm.findField('fyj_quality_case__fyj_check_type').getValue();
        if(fyj_check_type == '1'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }else if(fyj_check_type == '2'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').show();
            var fyj_spot_check_type = myForm.findField('fyj_quality_case__fyj_spot_check_type').getValue();
            if(fyj_spot_check_type == '1'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').show();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }else if(fyj_spot_check_type == '2'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').show();
            }else{
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }
        }else{
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }
    }
    
    event.on('beforecreate', function(event){
        becreate();
	});
	
	event.on('afteraudit', function(formNode) {
        becreate();
    });
	
    check_type.on('change',function(field){
        becreate();
    });
	spot_check_type.on('change',function(field){
        becreate();
	});
};

config.eventcfg = {
    initOther : function() {
        var myForm = this.form;
        var fyj_check_type = myForm.findField('fyj_quality_case__fyj_check_type').getValue();
        if(fyj_check_type == '1'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }else if(fyj_check_type == '2'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').show();
            var fyj_spot_check_type = myForm.findField('fyj_quality_case__fyj_spot_check_type').getValue();
            if(fyj_spot_check_type == '1'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').show();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }else if(fyj_spot_check_type == '2'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').show();
            }else{
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }
        }else{
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }
    }
   
}