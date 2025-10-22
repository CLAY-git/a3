Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_work_pick_apply__fyj_auditing',type:'string'}},
	{col:{header:'领料状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_state.length; i++) {
				if (Datafyj_pick_state[i][0] == value)
					return Datafyj_pick_state[i][1];
			}
		}}, field:{name:'fyj_work_pick_apply__fyj_pick_state',type:'string'}},
	{col:{header:'申请单号', width:159, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_apply_code',type:'string'}},
	{col:{header:'生产单号', width:163, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_work_code',type:'string'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_pick_apply__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:252, sortable:true}, field:{name:'fyj_work_pick_apply__fyj_memo',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_pick_apply__fyj_modify_date',type:'date'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_apply_id',type:'string'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_modify_userid',type:'string'}},
	{col:{header:'生产单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_pick_apply__fyj_work_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_pick_apply'
	};
	
	
	var showWorkOrder = function(val, metaData, record){
    var id = record.get('fyj_work_pick_apply__fyj_work_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showReport( \'7\',\'' + id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_pick_apply__fyj_work_code') {
        cols[i].col.renderer = showWorkOrder;
    }
}
		
	return new Jxstar.GridNode(config);
}