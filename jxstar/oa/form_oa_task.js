Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataoatimewarn = Jxstar.findComboData('oatimewarn');
	var Dataoaimportant = Jxstar.findComboData('oaimportant');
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
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'emptybox'},
					{xtype:'textfield', fieldLabel:'编制人', name:'oa_task__edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'任务名称', name:'oa_task__task_title', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:100},
					{xtype:'datefield', fieldLabel:'计划开始时间', name:'oa_task__start_date', format:'Y-m-d H:i', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'combo', fieldLabel:'提醒时间', name:'oa_task__warn_time', defaultval:'60',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataoatimewarn
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataoatimewarn[0][0]},
					{xtype:'hidden', fieldLabel:'执行人ID', name:'oa_task__task_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'任务ID', name:'oa_task__task_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.495,
				layout:'form',
				items:[
					{xtype:'datefield', fieldLabel:'编制日期', name:'oa_task__edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'trigger', fieldLabel:'执行人', name:'oa_task__task_user',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:60, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sys_user", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_user.user_name;user_id;dept_id;sys_dept.dept_name", "targetField":"oa_task.task_user;task_userid;dept_id;dept_name", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"user_name","likeType":"all","fieldName":"oa_task.task_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_oa_task_form');
						}},
					{xtype:'combo', fieldLabel:'重要程度', name:'oa_task__import_level', defaultval:'0',
						anchor:'100%', editable:false, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataoaimportant
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataoaimportant[0][0]},
					{xtype:'datefield', fieldLabel:'计划截止时间', name:'oa_task__end_date', format:'Y-m-d H:i', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'emptybox'},
					{xtype:'hidden', fieldLabel:'编制人ID', name:'oa_task__edit_userid', defaultval:'fun_getUserId()', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'任务内容', name:'oa_task__task_cont', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', height:120, maxLength:400}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'oa_task'
	};

	
	
	
	return new Jxstar.FormNode(config);
}