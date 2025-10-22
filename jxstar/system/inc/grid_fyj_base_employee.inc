config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_base_employee&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_base_employee__fyj_employee_id'); 
                var auditing = records[i].get('fyj_base_employee__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    },
    
    do_out: function() {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var brrow_state = records[0].get('fyj_base_employee__fyj_is_out');
        if(brrow_state=='2'){
            JxHint.alert(jx.project.tip1);//选择的记录中存在已离职的员工
            return;
        }
	    this.createWindow();
	},
    createWindow: function() {
        var printForm = new Ext.form.FormPanel({
			id: 'node_do_out',
			style: 'padding:20px;',
			border: false,
			frame: false,
			layout:'form',
			baseCls: 'x-plain',
			items: [
				{xtype:'textarea', fieldLabel:jx.project.tip2, name:'fyj_base_employee__fyj_out_reason', anchor:'90%',allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',  height:60, maxLength:200}
			]
		});
				
		//添加缺省值
		var form = printForm.getForm();	
		var self = this;
		//创建对话框
		var win = new Ext.Window({
			title:	jx.project.tip2,
			layout:'fit',
			width:400,
			height:220,
			resizable: true,
			modal: true,
			closeAction:'close',
			items:[printForm],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exeCheck(form);
					self.grid.getStore().reload();
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	},
    exeCheck: function(form) {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
		var fyj_out_reason = form.findField('fyj_base_employee__fyj_out_reason').getValue();
  		//设置请求的参数
		var params = 'funid=fyj_base_employee&fyj_out_reason='+fyj_out_reason+'&fyj_employee_id='+records[0].get('fyj_base_employee__fyj_employee_id')+'&pagetype=grid&eventcode=do_out'; 
        var endcall = function(data) {
		   //重新加载数据
		   self.grid.getStore().reload();
		};
		//发送请求
        //alert(params);
		Request.postRequest(params, endcall);
	},
}

config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)|| Ext.isEmpty(retData.data)|| retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if(retData.destFunId == 'sys_user'){
            params = 'funid=fyj_base_employee&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=afImpUser';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};