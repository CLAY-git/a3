Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_work_pick_apply__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'生产单号', name:'fyj_work_pick_apply__fyj_work_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_work_order_pick", "layoutPage":"", "sourceField":"fyj_work_order.fyj_work_code;fyj_work_id", "targetField":"fyj_work_pick_apply.fyj_work_code;fyj_work_id", "whereSql":"fyj_work_order.fyj_pick_state in ('2','3') and fyj_work_order.fyj_work_state in ('1','2')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_pick_apply.fyj_work_code"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_pick_apply_form');
						}},
					{xtype:'trigger', fieldLabel:'经手人', name:'fyj_work_pick_apply__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_work_pick_apply.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_pick_apply.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_pick_apply_form');
						}},
					{xtype:'combo', fieldLabel:'领料状态', name:'fyj_work_pick_apply__fyj_pick_state', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_pick_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_pick_state[0][0]},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_work_pick_apply__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'修改人id', name:'fyj_work_pick_apply__fyj_modify_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'申请单号', name:'fyj_work_pick_apply__fyj_apply_code', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_work_pick_apply__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_work_pick_apply__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_work_pick_apply__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'生产单id', name:'fyj_work_pick_apply__fyj_work_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_work_pick_apply__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_work_pick_apply__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_work_pick_apply__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'经手人id', name:'fyj_work_pick_apply__fyj_sales_userid', defaultval:'fun_getEmployeeId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_work_pick_apply__fyj_apply_id', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_work_pick_apply__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_work_pick_apply'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	
	
	return new Jxstar.FormNode(config);
}