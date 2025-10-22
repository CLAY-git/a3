Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataregstatus = Jxstar.findComboData('regstatus');

	var cols = [
	{col:{header:'*姓名', width:100, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:70,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"sys_user", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_user.user_name;user_id;dept_id;sys_dept.dept_name", "targetField":"sys_post_two.user_name;user_id;dept_id;dept_name", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"sys_post_two.user_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_sys_post_two_editgrid');
			}
		})}, field:{name:'sys_post_two__user_name',type:'string'}},
	{col:{header:'所属部门', width:100, sortable:true, editable:false,
		editor:new Ext.form.TextField({
			maxLength:100
		})}, field:{name:'sys_post_two__dept_name',type:'string'}},
	{col:{header:'*兼职部门', width:100, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:100,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"sys_dept", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_dept.dept_name;dept_id", "targetField":"sys_post_two.two_dept;tow_deptid", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"sys_post_two.two_dept"};
				JxSelect.createSelectWin(selcfg, this, 'node_sys_post_two_editgrid');
			}
		})}, field:{name:'sys_post_two__two_dept',type:'string'}},
	{col:{header:'设置日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'sys_post_two__two_date',type:'date'}},
	{col:{header:'*状态', width:100, sortable:true, defaultval:'0', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataregstatus
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Dataregstatus[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataregstatus.length; i++) {
				if (Dataregstatus[i][0] == value)
					return Dataregstatus[i][1];
			}
		}}, field:{name:'sys_post_two__two_state',type:'string'}},
	{col:{header:'备注', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:100
		})}, field:{name:'sys_post_two__two_desc',type:'string'}},
	{col:{header:'兼职部门ID', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'sys_post_two__tow_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'sys_post_two__two_id',type:'string'}},
	{col:{header:'部门ID', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'sys_post_two__dept_id',type:'string'}},
	{col:{header:'用户ID', width:100, sortable:true, colindex:10000, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:25
		})}, field:{name:'sys_post_two__user_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'sys_post_two'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}