Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'来源单号', width:146, sortable:true}, field:{name:'fyj_product_return_det__fyj_src_code',type:'string'}},
	{col:{header:'借出方', width:100, sortable:true}, field:{name:'fyj_product_return_det__fyj_borrow_trader',type:'string'}},
	{col:{header:'货品编码', width:157, sortable:true}, field:{name:'fyj_product_return_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:196, sortable:true}, field:{name:'fyj_product_return_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_product_return_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:110, sortable:true}, field:{name:'fyj_product_return_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:51, sortable:true}, field:{name:'fyj_product_return_det__fyj_unit',type:'string'}},
	{col:{header:'仓库可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_house_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'*归还数量', width:122, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_return_det__fyj_return_num',type:'float'}},
	{col:{header:'单价', width:70, sortable:true, align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_return_det__fyj_price',type:'float'}},
	{col:{header:'金额', width:71, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_return_det__fyj_money',type:'float'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_return_det__fyj_location_code',type:'string'}},
	{col:{header:'库位名称', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_id;fyj_house_name;fyj_house_code;", "targetField":"fyj_product_return_det.fyj_location_id;fyj_location_name;fyj_location_code", "whereSql":"fyj_base_house.fyj_house_type in ('1','2') and fyj_base_house.fyj_house_id like concat (?,'%')", "whereValue":"{fyj_product_return__fyj_house_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_return_det.fyj_location_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_return_det_editgrid');
			}
		})}, field:{name:'fyj_product_return_det__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_product_return_det__fyj_batch_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_return_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_return_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_return_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_return_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_return_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:137, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_return_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:146, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_return_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:170, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_return_det__fyj_det_memo',type:'string'}},
	{col:{header:'库存单位数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_return_det__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_return_det__fyj_store_unit',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_return_det__fyj_det_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_return_det__fyj_product_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_return_det__fyj_location_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_return_det__fyj_src_id',type:'string'}},
	{col:{header:'来源明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_return_det__fyj_src_det_id',type:'string'}},
	{col:{header:'归还单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_return_det__fyj_return_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_return_det'
	};
	
	config.param.substat = true;

	var storeNumrenderTask = function (val, metaData, record) {
    var fyj_borrow_id = record.get('fyj_product_return_det__fyj_src_id');
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showProductBorrow( \'' + fyj_borrow_id + '\')">' + val + '</a>';
    return html;
};

// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_return_det__fyj_src_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}

config.eventcfg = {
    //查看条码
    show_code: function () {
        var self = this;
        var event = self.grid.gridNode.event;
        var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records))
            return;
        var src_id = records[0].get("fyj_product_return_det__fyj_det_id");
        var product_id = records[0].get('fyj_product_return_det__fyj_product_id');
        var location_id = records[0].get('fyj_product_return_det__fyj_location_id');
        var batch_code = records[0].get('fyj_product_return_det__fyj_batch_code');
        var fyj_use_sn = records[0].get('fyj_product_return_det__fyj_use_sn');
        var fyj_src_det_id = records[0].get('fyj_product_return_det__fyj_src_det_id');

        if (fyj_use_sn != '1') {
            JxHint.alert(jx.project.tip20); //此货品没有开启序列号管理，无序列号可查看"
            return false;
        }
        var pform = JxUtil.getParentForm(this.grid);
        var auditing = pform.get('fyj_product_return__fyj_auditing');
        var out_id = pform.get('fyj_product_return__fyj_return_id');
        var house_id = pform.get('fyj_product_return__fyj_house_id');
        window.main_id = out_id;
        window.auditing = auditing;
        window.src_id = src_id;
        window.fyj_borrow_det_id = fyj_src_det_id;
        window.product_id = product_id;
        window.location_id = location_id;
        window.house_id = house_id;
        window.batch_code = batch_code;
        window.grid = self.grid;
        window.fun_id = "fyj_product_return_det";
        var where_sql = 'fyj_order_sn.fyj_src_det_id = ?';
        var where_type = 'string';
        var where_value = src_id;
        //加载数据
        var hdcall = function (grid) {
            //设置外键值与目标功能ID
            grid.destGrid = self.grid;
            //删除GRID的自定义参数
            grid.on('beforedestroy', function (gp) {
                gp.destSrcdetId = null;
                delete gp.destSrcdetId;
                gp.destSrcId = null;
                delete gp.destSrcId;
                gp.destGrid = null;
                delete gp.destGrid;
                gp = null;
                return true;
            });
            //显示数据
            JxUtil.delay(500, function () {
                grid.fkValue = src_id;
                Jxstar.loadData(grid, {
                    where_sql: where_sql,
                    where_value: where_value,
                    where_type: where_type
                });
            });
        };

        //打开&显示序列号
        var define = Jxstar.findNode('fyj_order_sn_return');
        Jxstar.showData({
            filename: define.gridpage, //define.layout
            title: define.nodetitle,
            pagetype: 'editgrid',
            nodedefine: define,
            callback: hdcall
        });
    }
};

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    var form = JxUtil.getParentForm(grid);
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_product_return_det__fyj_return_num'||e.field == 'fyj_product_return_det__fyj_price') {
            var fyj_return_num = e.record.get('fyj_product_return_det__fyj_return_num'); //出库数量
			var fyj_price = e.record.get('fyj_product_return_det__fyj_price'); //单价
			if (!fyj_return_num || fyj_return_num.length <= 0||parseFloat(fyj_return_num) <= 0) {
				e.record.set('fyj_product_return_det__fyj_return_num', '0');
				fyj_return_num = e.record.get('fyj_product_return_det__fyj_return_num'); //采购数量
			}
			if (!fyj_price || fyj_price.length <= 0||parseFloat(fyj_price) <= 0) {
				e.record.set('fyj_product_return_det__fyj_price', '0');
				fyj_price = e.record.get('fyj_product_return_det__fyj_price'); //采购数量
			}
            e.record.set('fyj_product_return_det__fyj_money', parseFloat(fyj_return_num) * parseFloat(fyj_price));
        }
    });
};
		
	return new Jxstar.GridNode(config);
}