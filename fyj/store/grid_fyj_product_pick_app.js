Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pick_type = Jxstar.findComboData('fyj_pick_type');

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
		}}, field:{name:'fyj_product_pick_app__fyj_auditing',type:'string'}},
	{col:{header:'单号', width:135, sortable:true}, field:{name:'fyj_product_pick_app__fyj_app_code',type:'string'}},
	{col:{header:'拣货单号', width:139, sortable:true}, field:{name:'fyj_product_pick_app__fyj_pick_code',type:'string'}},
	{col:{header:'申请单号', width:131, sortable:true}, field:{name:'fyj_product_pick_app__fyj_apply_code',type:'string'}},
	{col:{header:'来源单号', width:126, sortable:true}, field:{name:'fyj_product_pick_app__fyj_src_code',type:'string'}},
	{col:{header:'申请人', width:100, sortable:true}, field:{name:'fyj_product_pick_app__fyj_sales_user',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_product_pick_app__fyj_house_name',type:'string'}},
	{col:{header:'出库区域', width:100, sortable:true}, field:{name:'fyj_product_pick_app__fyj_area_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_pick_app__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_app__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_pick_app__fyj_edit_dept',type:'string'}},
	{col:{header:'区域编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_app__fyj_area_code',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_edit_deptid',type:'string'}},
	{col:{header:'申请人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_sales_userid',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_house_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_app_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_src_id',type:'string'}},
	{col:{header:'拣货id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_pick_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_edit_userid',type:'string'}},
	{col:{header:'申请id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_apply_id',type:'string'}},
	{col:{header:'区域id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_app__fyj_area_id',type:'string'}},
	{col:{header:'来源类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_type.length; i++) {
				if (Datafyj_pick_type[i][0] == value)
					return Datafyj_pick_type[i][1];
			}
		}}, field:{name:'fyj_product_pick_app__fyj_src_type',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_pick_app'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var fyj_src_type = record.get('fyj_product_pick_app__fyj_src_type');
     var fyj_src_id = record.get('fyj_product_pick_app__fyj_src_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+fyj_src_id+'\',\''+fyj_src_type+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_apply_id = record.get('fyj_product_pick_app__fyj_apply_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPickApply( \''+fyj_apply_id+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask3 = function(val, metaData, record) {
     var fyj_pick_id = record.get('fyj_product_pick_app__fyj_pick_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPick( \''+fyj_pick_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_pick_app__fyj_src_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'fyj_product_pick_app__fyj_apply_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'fyj_product_pick_app__fyj_pick_code') {
	   cols[i].col.renderer = storeNumrenderTask3;
	}
}
		
	return new Jxstar.GridNode(config);
}