Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_sales_order_invoice__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'客户名称', name:'fyj_sales_order_invoice__fyj_customer_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sel_fyj_base_customer", "layoutPage":"", "sourceField":"v_base_customer_address.fyj_customer_name;fyj_customer_code;fyj_depositary_bank;fyj_bank_account;fyj_invoice_company;fyj_taxpayer_code;fyj_billing_address;fyj_invoice_phone;fyj_receive_phone;fyj_receive_email;fyj_customer_id", "targetField":"fyj_sales_order_invoice.fyj_customer_name;fyj_customer_code;fyj_depositary_bank;fyj_bank_account;fyj_invoice_company;fyj_taxpayer_code;fyj_billing_address;fyj_invoice_phone;fyj_receive_phone;fyj_receive_email;fyj_customer_id", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_sales_order_invoice.fyj_customer_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_sales_order_invoice_form');
						}},
					{xtype:'textfield', fieldLabel:'纳税人识别号', name:'fyj_sales_order_invoice__fyj_taxpayer_code', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'开户银行', name:'fyj_sales_order_invoice__fyj_depositary_bank', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'开票电话', name:'fyj_sales_order_invoice__fyj_invoice_phone', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'电票接收手机', name:'fyj_sales_order_invoice__fyj_receive_phone', anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_sales_order_invoice__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'经手人id', name:'fyj_sales_order_invoice__fyj_sales_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'单号', name:'fyj_sales_order_invoice__fyj_invoice_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'trigger', fieldLabel:'经手人', name:'fyj_sales_order_invoice__fyj_sales_user',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_sales_order_invoice.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_sales_order_invoice.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_sales_order_invoice_form');
						}},
					{xtype:'textfield', fieldLabel:'开票公司名', name:'fyj_sales_order_invoice__fyj_invoice_company', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'银行账号', name:'fyj_sales_order_invoice__fyj_bank_account', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'开票地址', name:'fyj_sales_order_invoice__fyj_billing_address', anchor:'100%', maxLength:200},
					{xtype:'textfield', fieldLabel:'电票接收邮箱', name:'fyj_sales_order_invoice__fyj_receive_email', anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_sales_order_invoice__fyj_customer_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_sales_order_invoice__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_sales_order_invoice__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_sales_order_invoice__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'开票金额', name:'fyj_sales_order_invoice__fyj_total_money', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_sales_order_invoice__fyj_invoice_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_sales_order_invoice__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户编码', name:'fyj_sales_order_invoice__fyj_customer_code', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_sales_order_invoice__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_sales_order_invoice'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	
	
	return new Jxstar.FormNode(config);
}