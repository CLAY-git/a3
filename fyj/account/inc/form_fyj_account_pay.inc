config.initpage = function(formNode){
    var form = formNode.page.getForm();
    /*var fyj_receipt_moneytxt = form.findField('fyj_account_pay__fyj_receipt_money');
    var fyj_zr_moneytxt = form.findField('fyj_account_pay__fyj_zr_money');
    var setactually_money = function(){
        var fyj_receipt_money = form.findField('fyj_account_pay__fyj_receipt_money').getValue();
        var fyj_zr_money = form.findField('fyj_account_pay__fyj_zr_money').getValue();
		var fyj_actually_money = parseFloat(fyj_receipt_money) - parseFloat(fyj_zr_money);
        if((fyj_receipt_money>0 && fyj_receipt_money<fyj_zr_money) || (fyj_receipt_money < 0 && Math.abs(fyj_receipt_money) < Math.abs(fyj_zr_money))){
            JxHint.alert(jx.project.tip47);//折让金额不能大于付款金额，不能执行
            form.findField('fyj_account_pay__fyj_actually_money').setValue('');
            return false;
        }
        form.findField('fyj_account_pay__fyj_actually_money').setValue(fyj_actually_money);
    }
    fyj_receipt_moneytxt.on('change', function(field){
        setactually_money();
    });
    fyj_zr_moneytxt.on('change', function(field){
        setactually_money();
    });*/
    
    var myForm = formNode.page.getForm();
	var event = formNode.event;
  	
    event.on('aftercreate', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('aftersave', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
}

config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_account_pay__fyj_pay_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_account_pay__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_account_pay__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_account_pay&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });   
	}
}