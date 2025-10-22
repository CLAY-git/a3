Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datapay_terms = Jxstar.findComboData('pay_terms');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_base_supplier__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'textfield', fieldLabel:'供应商名称', name:'fyj_base_supplier__fyj_supplier_name', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'付款条件', name:'fyj_base_supplier__fyj_pay_terms', defaultval:'1',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datapay_terms
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datapay_terms[0][0]},
					{xtype:'textfield', fieldLabel:'银行账号', name:'fyj_base_supplier__fyj_bank_account', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'社会信用代码', name:'fyj_base_supplier__fyj_social_credit_code', anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'修改人id', name:'fyj_base_supplier__fyj_modify_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_base_supplier__fyj_supplier_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'供应商编码', name:'fyj_base_supplier__fyj_supplier_code', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'供应商简称', name:'fyj_base_supplier__fyj_supplier_jname', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'法人代表', name:'fyj_base_supplier__fyj_legal_representative', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'开户银行', name:'fyj_base_supplier__fyj_depositary_bank', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_base_supplier__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'未核销金额', name:'fyj_base_supplier__fyj_not_money', defaultval:'0', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_base_supplier__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_base_supplier__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_base_supplier__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_base_supplier__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'修改日期', name:'fyj_base_supplier__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_base_supplier__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_base_supplier__fyj_memo', anchor:'100%', height:90, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_base_supplier'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_base_supplier__fyj_supplier_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_base_supplier__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_base_supplier__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_base_supplier&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });   
	}
}

config.initpage = function(formNode){
	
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
};
	
	return new Jxstar.FormNode(config);
}