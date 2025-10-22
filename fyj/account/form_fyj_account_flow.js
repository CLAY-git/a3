Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datasettlement_method = Jxstar.findComboData('settlement_method');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_account_flow__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'客户名称', name:'fyj_account_flow__fyj_customer_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sel_fyj_base_customer", "layoutPage":"", "sourceField":"v_base_customer_address.fyj_customer_code;fyj_customer_name;fyj_customer_id;fyj_sales_userid;fyj_sales_user;", "targetField":"fyj_account_flow.fyj_customer_code;fyj_customer_name;fyj_customer_id;fyj_sales_userid;fyj_sales_user;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_account_flow.fyj_customer_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_account_flow_form');
						}},
					{xtype:'trigger', fieldLabel:'资金账户', name:'fyj_account_flow__fyj_account_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:100, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_funds_account", "layoutPage":"", "sourceField":"fyj_funds_account.fyj_account_name;fyj_account_code;fyj_account_id", "targetField":"fyj_account_flow.fyj_account_name;fyj_account_code;fyj_account_id", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_account_flow.fyj_account_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_account_flow_form');
						}},
					{xtype:'numberfield', fieldLabel:'收款金额', name:'fyj_account_flow__fyj_receipt_money', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'datefield', fieldLabel:'收款日期', name:'fyj_account_flow__fyj_flow_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_account_flow__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_account_flow__fyj_customer_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_account_flow__fyj_edit_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'收款单号', name:'fyj_account_flow__fyj_flow_code', anchor:'100%', maxLength:50},
					{xtype:'trigger', fieldLabel:'业务员', name:'fyj_account_flow__fyj_sales_user',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_account_flow.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_account_flow.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_account_flow_form');
						}},
					{xtype:'textfield', fieldLabel:'资金账户编码', name:'fyj_account_flow__fyj_account_code', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'numberfield', fieldLabel:'实收金额', name:'fyj_account_flow__fyj_actually_money', defaultval:'0', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'结算方式', name:'fyj_account_flow__fyj_settlement_method',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datasettlement_method
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datasettlement_method[0][0]},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_account_flow__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'资金账户id', name:'fyj_account_flow__fyj_account_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_account_flow__fyj_flow_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户编码', name:'fyj_account_flow__fyj_customer_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_account_flow__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_account_flow__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_account_flow__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'折让金额', name:'fyj_account_flow__fyj_zr_money', defaultval:'0', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_account_flow__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_account_flow__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_account_flow__fyj_edit_deptid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'业务员id', name:'fyj_account_flow__fyj_sales_userid', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'摘要', name:'fyj_account_flow__fyj_summary', anchor:'100%', height:60, maxLength:200},
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_account_flow__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_account_flow'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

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
        var grid = myform.myGrid;
 		grid.getStore().reload();
	    self.refreshForm();
        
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
		var keyid = form.get('fyj_account_flow__fyj_flow_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_account_flow__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_account_flow__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_account_flow&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });   
	}
}
	
	return new Jxstar.FormNode(config);
}