Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_pur_order__fyj_auditing',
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
					{xtype:'textfield', fieldLabel:'供应商编码', name:'fyj_pur_order__fyj_supplier_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'trigger', fieldLabel:'业务员', name:'fyj_pur_order__fyj_sales_user',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sys_user", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_user.user_id;user_name;", "targetField":"fyj_pur_order.fyj_sales_userid;fyj_sales_user;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_pur_order.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_pur_order_form');
						}},
					{xtype:'numberfield', fieldLabel:'总金额', name:'fyj_pur_order__fyj_total_money', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'未付款金额', name:'fyj_pur_order__fyj_not_money', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'完成状态', name:'fyj_pur_order__fyj_pur_state',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_pur_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_pur_state[0][0]},
					{xtype:'trigger', fieldLabel:'供应商名称', name:'fyj_pur_order__fyj_supplier_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_supplier", "layoutPage":"", "sourceField":"fyj_base_supplier.fyj_supplier_id;fyj_supplier_code;fyj_supplier_name;", "targetField":"fyj_pur_order.fyj_supplier_id;fyj_supplier_code;fyj_supplier_name;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_pur_order.fyj_supplier_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_pur_order_form');
						}},
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_pur_order__fyj_delivery_date', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'numberfield', fieldLabel:'已付款金额', name:'fyj_pur_order__fyj_yet_money', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'采购单号', name:'fyj_pur_order__fyj_order_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_pur_order__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_pur_order__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_pur_order__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_pur_order__fyj_memo', anchor:'100%', height:90, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_pur_order'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	
	
	return new Jxstar.FormNode(config);
}