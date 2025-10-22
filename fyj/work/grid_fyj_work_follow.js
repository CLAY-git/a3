Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_work_state = Jxstar.findComboData('fyj_work_state');
	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');

	var cols = [
	{col:{header:'工单状态', width:77, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_work_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_work_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_work_state.length; i++) {
				if (Datafyj_work_state[i][0] == value)
					return Datafyj_work_state[i][1];
			}
		}}, field:{name:'fyj_work_order__fyj_work_state',type:'string'}},
	{col:{header:'领料状态', width:74, sortable:true, align:'center',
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
		}}, field:{name:'fyj_work_order__fyj_pick_state',type:'string'}},
	{col:{header:'生产单号', width:125, sortable:true}, field:{name:'fyj_work_order__fyj_work_code',type:'string'}},
	{col:{header:'货品编码', width:142, sortable:true}, field:{name:'fyj_work_order__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:137, sortable:true}, field:{name:'fyj_work_order__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:127, sortable:true}, field:{name:'fyj_work_order__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:136, sortable:true}, field:{name:'fyj_work_order__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:44, sortable:true}, field:{name:'fyj_work_order__fyj_unit',type:'string'}},
	{col:{header:'生产数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_work_order__fyj_work_num',type:'float'}},
	{col:{header:'生产部门', width:100, sortable:true}, field:{name:'fyj_work_order__fyj_product_dept',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_work_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_product_id',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_work_order__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_work_order__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_work_order__fyj_edit_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_work_follow'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_work_id = record.get('fyj_work_order__fyj_work_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showReport( \'7\',\''+fyj_work_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_work_order__fyj_work_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}
}
		
	return new Jxstar.GridNode(config);
}